# Security Policy

Compass holds agent skills and the scripts that rebuild them. It should never
contain credentials, session data, logs or private files.

Please do not open a public issue for secrets or private data. Use GitHub
private vulnerability reporting, or contact the maintainer through their GitHub
profile. Include the affected file and what it exposes, without repeating the
secret.

In scope: tracked files, the scripts, and any skill text that could make an agent
leak data or take an action the user did not ask for. Problems that also exist
in a vendored skill's own project should be reported there too.
