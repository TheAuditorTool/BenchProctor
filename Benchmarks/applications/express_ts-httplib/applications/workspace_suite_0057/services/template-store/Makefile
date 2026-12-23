CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lxml2 -pthread
SOURCES = build_profile.cpp collect_membership.cpp enrich_threshold.cpp format_summary.cpp load_header.cpp resolve_checkpoint.cpp rotate_profile.cpp server_main.cpp template_apply.cpp
TARGET  = template_apply

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
