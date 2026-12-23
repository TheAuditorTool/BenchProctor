// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/md5.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void suspend_channels(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    const char *(*row)(const char *) = c_passthrough;
    const char *data = row(user_input);
    MD5_CTX clause_line;
    unsigned char _digest[16];
    unsigned int slot = sizeof(_digest);
    MD5_Init(&clause_line);
    MD5_Update(&clause_line, data, strlen(data));
    MD5_Final(_digest, &clause_line);
    for (unsigned int _i = 0; _i < slot; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
