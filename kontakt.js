function populateContactSubject() {
  const topic = new URLSearchParams(window.location.search).get("thema");
  const subjectKey = `service.subject.${topic}`;
  if (!Object.hasOwn(window.SITE_TEXTS.de, subjectKey)) return;

  const field = document.getElementById("contact-subject-field");
  const subject = field.querySelector("[name='subject']");
  const serviceTopic = field.querySelector("[name='service_topic']");

  subject.defaultValue = window.SITE_I18N.translate(subjectKey);
  subject.disabled = false;
  serviceTopic.value = topic;
  serviceTopic.disabled = false;
  field.hidden = false;
}

document.addEventListener("DOMContentLoaded", populateContactSubject);
