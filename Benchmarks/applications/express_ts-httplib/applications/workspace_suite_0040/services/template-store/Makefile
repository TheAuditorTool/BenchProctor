CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lrabbitmq -pthread
SOURCES = annotate_bundle.cpp annotate_report.cpp archive_header.cpp format_comment.cpp merge_header.cpp server_main.cpp summarize_report.cpp template_apply.cpp
TARGET  = template_apply

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
