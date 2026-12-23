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

void reassign_departments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    const char *(*topic)(const char *) = c_passthrough;
    const char *data = topic(user_input);
    MD5_CTX heading_slip;
    unsigned char _digest[16];
    unsigned int listing = sizeof(_digest);
    MD5_Init(&heading_slip);
    MD5_Update(&heading_slip, data, strlen(data));
    MD5_Final(_digest, &heading_slip);
    for (unsigned int _i = 0; _i < listing; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
