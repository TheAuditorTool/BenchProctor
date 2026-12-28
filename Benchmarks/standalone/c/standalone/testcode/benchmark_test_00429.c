// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>
#include <libxml/xmlreader.h>

struct pamphlet_card { const char *row_panel; };

void summarize_events(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    struct pamphlet_card posting_block;
    posting_block.row_panel = user_input;
    const char *data = posting_block.row_panel;
    xmlTextReaderPtr _reader = xmlReaderForMemory(data, (int)strlen(data), "noname.xml", NULL, XML_PARSE_NONET);
    if (_reader != NULL) {
        while (xmlTextReaderRead(_reader) == 1) {
            if (xmlTextReaderNodeType(_reader) == 10) break;
            const unsigned char *_text = xmlTextReaderConstValue(_reader);
            if (_text != NULL) fputs((const char *)_text, stdout);
        }
        xmlFreeTextReader(_reader);
    }
}

int main(int argc, char **argv)
{
    summarize_events(argc, argv);
    return 0;
}
