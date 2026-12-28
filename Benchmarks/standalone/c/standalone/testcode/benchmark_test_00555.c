// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void hold_lots(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy != NULL) printf("showing view %s\n", _opt_copy);
    free(_opt_copy);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t entry;
    regmatch_t chunk_stack[2];
    if (regcomp(&entry, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&entry, user_input, 2, chunk_stack, 0) == 0 && chunk_stack[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(chunk_stack[1].rm_eo - chunk_stack[1].rm_so), user_input + chunk_stack[1].rm_so);
        regfree(&entry);
    }
    size_t _cap = (size_t)strtoul(data, NULL, 10);
    if (_cap < 16) _cap = 16;
    char *_buf = malloc(16);
    if (_buf == NULL) return;
    strcpy(_buf, "record");
    _buf = realloc(_buf, _cap);
    if (_buf == NULL) return;
    printf("%s %zu\n", _buf, _cap);
    free(_buf);
}

int main(int argc, char **argv)
{
    hold_lots(argc, argv);
    return 0;
}
