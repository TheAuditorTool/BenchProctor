CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp format_digest.cpp merge_revision.cpp publish_revision.cpp publish_syndication.cpp resolve_bundle.cpp resolve_syndication.cpp server_main.cpp taxonomy_tag.cpp
TARGET  = taxonomy_tag

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
