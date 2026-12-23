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

void show_tasks(int argc, char **argv)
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
    const char *clause_stack = "config";
    if (regcomp(&record, "^[a-zA-Z0-9 #._~-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&record, _opt, 0, NULL, 0) == 0) clause_stack = _opt;
        regfree(&record);
    }
    printf("showing format %s\n", clause_stack);
    char note[512];
    snprintf(note, sizeof(note), "/var/app/data/%s", data);
    int _fd = open(note, O_RDONLY);
    if (_fd >= 0) close(_fd);
}
