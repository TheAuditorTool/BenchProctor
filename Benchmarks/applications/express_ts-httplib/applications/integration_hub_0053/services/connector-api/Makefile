CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -pthread
SOURCES = annotate_summary.cpp audit_summary.cpp collect_window.cpp connector_invoke.cpp format_window.cpp render_profile.cpp resolve_mapping.cpp rotate_index.cpp server_main.cpp
TARGET  = connector_invoke

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
