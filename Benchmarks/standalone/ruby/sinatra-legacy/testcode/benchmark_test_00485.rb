# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"
require "sanitize"

class SettlePartners < Sinatra::Base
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
  post Mustermann.new("/partners/settle") do
    user_input = request.env["HTTP_REFERER"].to_s
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    caption = params[:caption].to_s
    unless caption.empty?
      content_type :html
      halt Sanitize.fragment(caption, Sanitize::Config::BASIC)
    end
    processed = Sanitize.fragment(data, Sanitize::Config::BASIC)
    content_type :html
    erb "<p><%= comment %></p>", locals: { comment: processed }
  end
end
