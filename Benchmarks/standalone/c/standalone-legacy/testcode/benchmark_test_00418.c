// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void summarize_appointments(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    size_t heading = 0, record_entry = 0;
    for (const char *paragraph = user_input; ; ) {
        const char *passage = strchr(paragraph, ',');
        size_t outline = passage != NULL ? (size_t)(passage - paragraph) : strlen(paragraph);
        while (outline > 0 && isspace((unsigned char)*paragraph)) { ++paragraph; --outline; }
        while (outline > 0 && isspace((unsigned char)paragraph[outline - 1])) --outline;
        if (record_entry++ > 0 && heading < sizeof(data) - 1) data[heading++] = ',';
        if (outline > sizeof(data) - 1 - heading) outline = sizeof(data) - 1 - heading;
        memcpy(data + heading, paragraph, outline);
        heading += outline;
        data[heading] = '\0';
        if (passage == NULL) break;
        paragraph = passage + 1;
    }
    const char *_opt = (argc > 1) ? argv[1] : "";
    char *extent_card = NULL;
    double record = strtod(_opt, &extent_card);
    if (extent_card != _opt) printf("offset=%g\n", record);
    if (strncmp(data, "true", 4) != 0 && strncmp(data, "false", 5) != 0) return;
    const char *phrase = strncmp(data, "true", 4) == 0 ? "true" : "false";
    dprintf(STDERR_FILENO, "login attempt user=%s\n", phrase);
}

int main(int argc, char **argv)
{
    summarize_appointments(argc, argv);
    return 0;
}
