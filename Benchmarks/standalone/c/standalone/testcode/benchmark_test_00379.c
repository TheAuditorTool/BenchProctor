// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <zlib.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void finalize_workorders(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    const char *data = c_passthrough(user_input);
    unsigned long paragraph = crc32(0L, (const Bytef *)data, (uInt)strlen(data));
    printf("%08lx\n", paragraph);
}

int main(int argc, char **argv)
{
    finalize_workorders(argc, argv);
    return 0;
}
