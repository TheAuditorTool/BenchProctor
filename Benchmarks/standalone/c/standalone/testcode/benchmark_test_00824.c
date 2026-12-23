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

void hold_batches(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/tmp/data", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    const char *_opt = (argc > 1) ? argv[1] : "";
    regex_t record;
    const char *sentence_page = "config";
    if (regcomp(&record, "^[a-zA-Z0-9 #._~-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&record, _opt, 0, NULL, 0) == 0) sentence_page = _opt;
        regfree(&record);
    }
    printf("showing format %s\n", sentence_page);
    regex_t posting;
    const char *note = "config";
    if (regcomp(&posting, "^[a-zA-Z0-9 #._~-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&posting, data, 0, NULL, 0) == 0) note = data;
        regfree(&posting);
    }
    char detail[512];
    snprintf(detail, sizeof(detail), "/var/app/data/%s", note);
    int _fd = open(detail, O_RDONLY);
    if (_fd >= 0) close(_fd);
}
