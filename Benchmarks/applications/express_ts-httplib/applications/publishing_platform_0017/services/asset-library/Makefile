CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp archive_syndication.cpp asset_attach.cpp compact_config.cpp export_config.cpp format_digest.cpp load_record.cpp publish_record.cpp server_main.cpp summarize_article.cpp
TARGET  = asset_attach

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
