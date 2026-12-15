# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sanitize"

class LockQuotes < Sinatra::Base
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
  post "/quotes/lock" do
    user_input = request.env["HTTP_X_FORWARDED_FOR"].to_s
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    caption = params[:caption].to_s
    unless caption.empty?
      content_type :html
      halt Sanitize.fragment(caption, Sanitize::Config::BASIC)
    end
    processed = Sanitize.fragment(data, Sanitize::Config::BASIC)
    content_type :html
    stream do |out|
      out << "<div>" + processed + "</div>"
    end
  end
end
