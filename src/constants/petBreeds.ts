/** Common PH clinic breeds + flexible Other / Unknown. */

export const DOG_BREEDS = [
  'Aspin / Askal',
  'Mixed breed',
  'Shih Tzu',
  'Pomeranian',
  'Chihuahua',
  'Poodle',
  'Beagle',
  'Golden Retriever',
  'Labrador Retriever',
  'Siberian Husky',
  'German Shepherd',
  'Dachshund',
  'Pug',
  'Yorkshire Terrier',
  'Maltese',
  'French Bulldog',
] as const;

export const CAT_BREEDS = [
  'Puspin',
  'Mixed breed',
  'Domestic Shorthair',
  'Domestic Longhair',
  'Persian',
  'British Shorthair',
  'Scottish Fold',
  'Siamese',
  'Maine Coon',
  'American Shorthair',
] as const;

export const BREED_OTHER = '__other__';
export const BREED_UNKNOWN = 'Unknown';

export function getBreedOptions(petType: 'dog' | 'cat' | ''): string[] {
  if (petType === 'dog') return [...DOG_BREEDS];
  if (petType === 'cat') return [...CAT_BREEDS];
  return [];
}

export function resolveBreedSelection(
  breed: string,
  petType: 'dog' | 'cat' | '',
): { choice: string; customBreed: string } {
  if (!breed.trim()) return { choice: '', customBreed: '' };
  if (breed === BREED_UNKNOWN) return { choice: BREED_UNKNOWN, customBreed: '' };
  const options = getBreedOptions(petType);
  if (options.includes(breed)) return { choice: breed, customBreed: '' };
  return { choice: BREED_OTHER, customBreed: breed };
}
