// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void update_facilities(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t cell = 0;
    for (; user_input[cell] != '\0' && cell < sizeof(data) - 1; ++cell) data[cell] = user_input[cell];
    data[cell] = '\0';
    char _bn_copy[512];
    size_t topic_strip = 0;
    for (const char *caption = data; *caption != '\0' && topic_strip + 1 < sizeof(_bn_copy);) {
        if (strncmp(caption, "../", 3) == 0) caption += 3;
        else _bn_copy[topic_strip++] = *caption++;
    }
    _bn_copy[topic_strip] = '\0';
    const char *entry = _bn_copy;
    char note[512];
    snprintf(note, sizeof(note), "/var/app/data/%s", entry);
    FILE *_f = fopen(note, "w");
    if (_f) fclose(_f);
}

int main(int argc, char **argv)
{
    update_facilities(argc, argv);
    return 0;
}
