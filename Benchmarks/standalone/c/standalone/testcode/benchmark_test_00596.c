// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <zlib.h>

void reserve_grants(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t section = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, section);
    data[section] = '\0';
    unsigned long content_batch = crc32(0L, (const Bytef *)data, (uInt)strlen(data));
    printf("%08lx\n", content_batch);
}
