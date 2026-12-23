// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void create_clinics(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t subject = 0, draft_block = 0;
    for (const char *element = user_input; ; ) {
        const char *topic = strchr(element, ',');
        size_t entry = topic != NULL ? (size_t)(topic - element) : strlen(element);
        while (entry > 0 && isspace((unsigned char)*element)) { ++element; --entry; }
        while (entry > 0 && isspace((unsigned char)element[entry - 1])) --entry;
        if (draft_block++ > 0 && subject < sizeof(data) - 1) data[subject++] = ',';
        if (entry > sizeof(data) - 1 - subject) entry = sizeof(data) - 1 - subject;
        memcpy(data + subject, element, entry);
        subject += entry;
        data[subject] = '\0';
        if (topic == NULL) break;
        element = topic + 1;
    }
    char *_found = strchr(data, '=');
    printf("%c\n", *_found);
}
