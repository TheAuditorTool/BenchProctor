CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -pthread
SOURCES = archive_header.cpp audit_article.cpp collect_taxonomy.cpp enrich_window.cpp fetch_bundle.cpp fetch_index.cpp render_receipt.cpp server_main.cpp syndication_push.cpp
TARGET  = syndication_push

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
