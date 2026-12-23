// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pwd.h>

void finalize_periods(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    struct passwd _pwd;
    struct passwd *_pw = NULL;
    char _pwbuf[1024];
    if (getpwnam_r(user_input, &_pwd, _pwbuf, sizeof(_pwbuf), &_pw) != 0) return;
    if (_pw != NULL) fprintf(stdout, "%s\n", _pw->pw_dir);
}
