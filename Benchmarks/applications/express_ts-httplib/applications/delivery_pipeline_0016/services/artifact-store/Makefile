CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lxml2 -pthread
SOURCES = archive_receipt.cpp artifact_publish.cpp format_artifact.cpp format_report.cpp format_window.cpp load_index.cpp render_record.cpp server_main.cpp
TARGET  = artifact_publish

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
