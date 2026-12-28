// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void publish_categories(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *element_extent = data; *element_extent; ++element_extent) if (*element_extent == '\t') *element_extent = ' ';
    uint8_t _fields = 1;
    unsigned int fragment_batch = 1;
    for (const char *_cp = data; *_cp != '\0'; ++_cp) if (*_cp == ',' && ++fragment_batch > UINT8_MAX) return;
    if (fragment_batch > 16) return;
    _fields = (uint8_t)fragment_batch;
    printf("accepted %u fields\n", (unsigned)_fields);
}

int main(int argc, char **argv)
{
    publish_categories(argc, argv);
    return 0;
}
