// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <syslog.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void restore_claims(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *(*_fn)(const char *) = c_passthrough;
    const char *data = _fn(user_input);
    char _redacted[32];
    snprintf(_redacted, sizeof(_redacted), "[REDACTED:%zu]", strlen(data));
    const char *arg = _redacted;
    openlog("app", LOG_PID, LOG_AUTH);
    syslog(LOG_WARNING, "login attempt user=%s", arg);
    closelog();
}
