import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import JobCard from "../../components/JobCard";

// a fake job to test with
const job = {
  _id: "123",
  title: "Barista",
  company: "Cafe Lune",
  location: "Toronto, ON",
  type: "Part-time",
  category: "Food service",
  pay: "$18.00/hr",
  abroad: true,
  description: "Make coffee and serve customers."
};

test("JobCard shows the job title, company and pay", () => {
  render(
    <MemoryRouter>
      <JobCard job={job} />
    </MemoryRouter>
  );
  expect(screen.getByText("Barista")).toBeTruthy();
  expect(screen.getByText("Cafe Lune")).toBeTruthy();
  expect(screen.getByText("$18.00/hr")).toBeTruthy();
});

test("JobCard matches the snapshot", () => {
  const { asFragment } = render(
    <MemoryRouter>
      <JobCard job={job} />
    </MemoryRouter>
  );
  expect(asFragment()).toMatchSnapshot();
});
