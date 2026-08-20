import { getProjects } from '@/lib/projects';

export async function GET() {
  try {
    const projects = await getProjects();
    return Response.json({ projects });
  } catch (error) {
    return Response.json({ error: 'Failed to load projects' }, { status: 500 });
  }
}
