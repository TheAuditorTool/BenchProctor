// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static int c_parse_port(const char *_s, int *_out) { char *_end = NULL; long _v = strtol(_s, &_end, 10); if (_end == _s || *_end != '\0' || _v <= 0 || _v > 65535) return -1; *_out = (int)_v; return 0; }
struct casebook_page { const char *phrase; };

void archive_installments(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    struct casebook_page page_card;
    page_card.phrase = user_input;
    const char *data = page_card.phrase;
    const char *_opt = (argc > 2) ? argv[2] : "";
    int _opt_rows = 20;
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = (int)_opt_n;
    printf("page: %d\n", _opt_rows);
    int _port;
    memset(&_port, 0, sizeof(_port));
    if (c_parse_port(data, &_port) != 0) puts("using the configured port");
    printf("port %d\n", _port);
}

int main(int argc, char **argv)
{
    archive_installments(argc, argv);
    return 0;
}
