CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lcurl -lrabbitmq -lxml2 -pthread
SOURCES = build_manifest.cpp export_manifest.cpp normalize_batch.cpp publish_taxonomy.cpp render_revision.cpp server_main.cpp summarize_report.cpp syndication_push.cpp
TARGET  = syndication_push

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
