// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void compose_extent(char **posting_row) { free(*posting_row); }

void price_carriers(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_copy __attribute__((cleanup(compose_extent))) = strdup(_opt);
    if (_opt_copy != NULL) printf("showing sort order %s\n", _opt_copy);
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
    for (char *outline_panel = data; *outline_panel; ++outline_panel) if (*outline_panel == '\t') *outline_panel = ' ';
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    printf("%s\n", _p);
    free(_p);
}

int main(int argc, char **argv)
{
    price_carriers(argc, argv);
    return 0;
}
