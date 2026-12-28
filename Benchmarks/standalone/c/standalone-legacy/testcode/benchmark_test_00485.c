// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>
#include <regex.h>
#include <libgen.h>

void review_categories(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    char caption[512];
    snprintf(caption, sizeof(caption), "%s", _opt);
    printf("format=%s\n", basename(caption));
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    FILE *topic_item = fmemopen(data, sizeof(data) - 1, "w");
    if (topic_item != NULL) { fputs(user_input, topic_item); fclose(topic_item); }
    regex_t tile;
    const char *note = "config";
    if (regcomp(&tile, "^(config|data|index|schema)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&tile, data, 0, NULL, 0) == 0) note = data;
        regfree(&tile);
    }
    char cell[512];
    snprintf(cell, sizeof(cell), "/var/app/data/%s", note);
    int _fd = open(cell, O_RDONLY);
    if (_fd >= 0) close(_fd);
}

int main(int argc, char **argv)
{
    review_categories(argc, argv);
    return 0;
}
