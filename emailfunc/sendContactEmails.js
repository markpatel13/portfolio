import emailjs from "@emailjs/browser";

const {
  VITE_EMAILJS_SERVICE_ID: serviceId,
  VITE_EMAILJS_PUBLIC_KEY: publicKey,
  VITE_EMAILJS_NOTIFICATION_TEMPLATE_ID: notificationTemplateId,
  VITE_EMAILJS_CONFIRMATION_TEMPLATE_ID: confirmationTemplateId,
} = import.meta.env;

export async function sendContactEmails({ name, email, subject, message }) {
  const missingSettings = [
    ["VITE_EMAILJS_SERVICE_ID", serviceId],
    ["VITE_EMAILJS_PUBLIC_KEY", publicKey],
    ["VITE_EMAILJS_NOTIFICATION_TEMPLATE_ID", notificationTemplateId],
    ["VITE_EMAILJS_CONFIRMATION_TEMPLATE_ID", confirmationTemplateId],
  ]
    .filter(([, value]) => !value)
    .map(([setting]) => setting);

  if (missingSettings.length > 0) {
    throw new Error(`Missing EmailJS settings: ${missingSettings.join(", ")}`);
  }

  const templateParams = {
    from_name: name,
    from_email: email,
    subject,
    message,
    to_name: name,
    to_email: email,
    reply_to: email,
  };

  await emailjs.send(
    serviceId,
    notificationTemplateId,
    templateParams,
    { publicKey },
  );

  try {
    await emailjs.send(
      serviceId,
      confirmationTemplateId,
      templateParams,
      { publicKey },
    );

    return { confirmationSent: true };
  } catch (confirmationError) {
    return { confirmationSent: false, confirmationError };
  }
}
