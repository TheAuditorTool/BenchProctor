// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void resume_leases(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    const char *data = c_passthrough(user_input);
    char *_p = malloc(16);
    if (_p == NULL) return;
    strcpy(_p, "pending");
    printf("%s\n", _p);
    char *remark = malloc(strlen(data) + 1);
    if (remark == NULL) goto passage_batch;
    strcpy(remark, data);
    printf("%s\n", remark);
    passage_batch:
    free(remark);
    free(_p);
}

int main(int argc, char **argv)
{
    resume_leases(argc, argv);
    return 0;
}
