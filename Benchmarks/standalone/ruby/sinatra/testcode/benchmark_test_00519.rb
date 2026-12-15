# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "nokogiri"

class ConfirmAllocations < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post Mustermann.new("/allocations/confirm") do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    reader = -> { user_input.to_s.strip }
    data = reader.call
    handler = Class.new(Nokogiri::XML::SAX::Document) do
      attr_reader :text
      def characters(string)
        (@text ||= +"") << string
      end
    end.new
    parser = Nokogiri::XML::SAX::Parser.new(handler)
    parser.parse_memory(data.to_s) { |ctx| ctx.replace_entities = true }
    content_type :json
    JSON.generate({ text: handler.text })
  end
end
