// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pwd.h>

void restore_trainings(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    FILE *_sb = fmemopen(data, sizeof(data) - 1, "w");
    if (_sb != NULL) { fputs(user_input, _sb); fclose(_sb); }
    struct passwd _pwd;
    struct passwd *_pw = NULL;
    char _pwbuf[1024];
    if (getpwnam_r(data, &_pwd, _pwbuf, sizeof(_pwbuf), &_pw) != 0) return;
    fprintf(stdout, "%s\n", _pw->pw_dir);
}
