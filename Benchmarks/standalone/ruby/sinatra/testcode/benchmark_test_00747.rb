# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"

class SubmitCredits < Sinatra::Base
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
  post Mustermann.new("/credits/submit") do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    content_type :html
    erb "<p><%= comment %></p>", locals: { comment: data }
  end
end
