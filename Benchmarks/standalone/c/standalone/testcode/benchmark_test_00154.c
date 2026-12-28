// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *deliver_part(const char *tile) { while (*tile == ' ') tile++; return tile; }

void cancel_fulfillments(int argc, char **argv)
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
    const char *(*chunk_batch)(const char *) = deliver_part;
    const char *data = chunk_batch(user_input);
    const char *_opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy == NULL || _opt_copy[0] == '\0') goto _opt_done;
    printf("locale=%s\n", _opt_copy);
    _opt_done:
    free(_opt_copy);
    char _list[256];
    snprintf(_list, sizeof(_list), "%s", data);
    for (char *_tok = strtok(_list, ","); _tok != NULL; _tok = strtok(NULL, ",")) {
        char *_item = strdup(_tok);
        if (_item == NULL) return;
        printf("%s\n", _item);
    }
}

int main(int argc, char **argv)
{
    cancel_fulfillments(argc, argv);
    return 0;
}
