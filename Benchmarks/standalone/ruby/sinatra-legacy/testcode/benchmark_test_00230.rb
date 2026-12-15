# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sanitize"

class PrioritizeWorkorders < Sinatra::Base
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
  post "/workorders/prioritize/*id" do
    user_input = params[:id].to_s
    transform = ->(v) { v.to_s.unicode_normalize(:nfc) }
    data = transform.call(user_input)
    caption = params[:caption].to_s
    unless caption.empty?
      content_type :html
      halt Sanitize.fragment(caption, Sanitize::Config::BASIC)
    end
    content_type :html
    "<div>" + data + "</div>"
  end
end
