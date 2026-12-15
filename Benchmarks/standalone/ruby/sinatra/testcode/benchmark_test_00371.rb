# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "rexml/parsers/streamparser"
require "rexml/streamlistener"

class ReopenPayouts < Sinatra::Base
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
  post Mustermann.new("/payouts/reopen") do
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    handler = Class.new do
      include REXML::StreamListener
      attr_reader :content
      def text(string)
        (@content ||= +"") << string
      end
    end.new
    REXML::Parsers::StreamParser.new(data.to_s, handler).parse
    content_type :json
    JSON.generate({ text: handler.content })
  end
end
