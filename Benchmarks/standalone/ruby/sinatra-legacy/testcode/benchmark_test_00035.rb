# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sanitize"

class ScheduleChannels < Sinatra::Base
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
  post "/channels/schedule" do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    tokens = user_input.split(',')
    data = tokens.join(' ')
    caption = params[:caption].to_s
    unless caption.empty?
      content_type :html
      halt Sanitize.fragment(caption, Sanitize::Config::BASIC)
    end
    processed = Sanitize.fragment(data, Sanitize::Config::BASIC)
    content_type :html
    "<div>" + processed + "</div>"
  end
end
