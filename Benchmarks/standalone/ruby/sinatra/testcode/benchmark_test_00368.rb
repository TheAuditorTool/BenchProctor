# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class CreateCustomers < Sinatra::Base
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
  post Mustermann.new("/customers/create") do
    user_input = params[:field].to_s
    transform = ->(v) { v.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = transform.call(user_input)
    panel = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    settings.set(:announcement, panel.to_s)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
