# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class ActivateTours < Sinatra::Base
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
  post "/tours/activate" do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    sheet = []
    user_input.to_s.split(',', -1).each { |summary_lot| sheet << summary_lot.strip }
    data = sheet.join(',')
    processed = data.to_s.gsub("<script", "&lt;script")
    content_type :html
    erb "<p><%= comment %></p>", locals: { comment: processed }
  end
end
