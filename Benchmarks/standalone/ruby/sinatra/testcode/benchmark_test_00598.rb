# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "redcarpet"

class ConfirmPatients < Sinatra::Base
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
  post "/patients/confirm" do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    block = []
    user_input.to_s.split(',', -1).each { |card_piece| block << card_piece.strip }
    data = block.join(',')
    processed = Redcarpet::Markdown.new(Redcarpet::Render::HTML.new(filter_html: true, no_styles: true, safe_links_only: true)).render(data)
    content_type :html
    erb "<p><%= comment %></p>", locals: { comment: processed }
  end
end
