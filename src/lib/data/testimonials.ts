export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  date: string;
  image?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Jessica Barnum",
    role: "Wedding Client · September 2018",
    rating: 5,
    text: "Leah was an absolute delight to work with. Professional, knowledgeable, easy-going, and totally fun to be around. My husband and I felt so genuinely 'gotten' by her. She captured moments we didn't even know were happening — and those ended up being our favorites.",
    date: "2018-09-15",
  },
  {
    id: "2",
    name: "Jessica Strickland",
    role: "Wedding Client",
    rating: 5,
    text: "I've known Leah since elementary school and felt so honored to have her be such a big part of my wedding day. From the very start, she reassured us that our wedding would be beautiful — and it truly was. All of our loved ones absolutely adored the photos.",
    date: "2019-06-20",
  },
  {
    id: "3",
    name: "Madison Neumann",
    role: "Repeat Client · Anniversary & Proposal Sessions",
    rating: 5,
    text: "We book anniversary photos with Leah every single year. We loved our first session so much that when Dave proposed, there was only one person I wanted capturing that moment. She has a gift for making you forget the camera is even there.",
    date: "2020-03-10",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
  },
  {
    id: "4",
    name: "Angela Hsu",
    role: "Portrait Client",
    rating: 5,
    text: "One of the best photographers I've ever worked with. Her approach is so innovative — she had us play games and whisper things to each other. It sounds silly but the results were these incredible, natural, genuine smiles I've never been able to fake in front of a camera.",
    date: "2021-07-14",
  },
];
