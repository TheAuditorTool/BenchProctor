# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sanitize"

class SubmitPatients < Sinatra::Base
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
  post "/patients/submit" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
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
