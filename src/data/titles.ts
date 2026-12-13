// Turns upload file names such as "s4-agriculture-2010-paper-1-past-paper-SSNEC"
// into readable titles. Titles already written by hand are left as they are.
export function displayTitle(
  data: { title: string; type: string; year?: number },
  subjectName?: string
) {
  const paper = data.title.match(/paper-(\d+)/i);
  if (data.type !== 'past-papers' || data.title.includes(' ') || !paper || !subjectName) {
    return data.title;
  }
  return `${subjectName} Paper ${paper[1]}${data.year ? `, ${data.year}` : ''}`;
}
