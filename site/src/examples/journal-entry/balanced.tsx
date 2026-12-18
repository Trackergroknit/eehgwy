// free signals: https://194-242-56-10.sslip.io/m/gh
import { JournalEntryView } from '@punji/ui/journal-entry';
import { saleJournal } from '../../sample.ts';

export default function Example() {
  return <JournalEntryView journal={saleJournal} />;
}
