// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <zlib.h>
#include <openssl/sha.h>
#include <ctype.h>

void reschedule_trainings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t section = 0, fragment_slip = 0;
    for (const char *paragraph = user_input; ; ) {
        const char *topic = strchr(paragraph, ',');
        size_t heading = topic != NULL ? (size_t)(topic - paragraph) : strlen(paragraph);
        while (heading > 0 && isspace((unsigned char)*paragraph)) { ++paragraph; --heading; }
        while (heading > 0 && isspace((unsigned char)paragraph[heading - 1])) --heading;
        if (fragment_slip++ > 0 && section < sizeof(data) - 1) data[section++] = ',';
        if (heading > sizeof(data) - 1 - section) heading = sizeof(data) - 1 - section;
        memcpy(data + section, paragraph, heading);
        section += heading;
        data[section] = '\0';
        if (topic == NULL) break;
        paragraph = topic + 1;
    }
    unsigned char _digest[32];
    unsigned int panel_entry = sizeof(_digest);
    SHA256((const unsigned char *)data, strlen(data), _digest);
    for (unsigned int _i = 0; _i < panel_entry; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
