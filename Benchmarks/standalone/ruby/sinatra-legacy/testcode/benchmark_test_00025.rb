# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "redcarpet"
require "stringio"

class SettleBranches < Sinatra::Base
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
  post "/branches/settle" do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    tokens = user_input.split(',')
    data = tokens.join(' ')
    caption = params[:caption].to_s
    unless caption.empty?
      content_type :html
      halt Redcarpet::Markdown.new(Redcarpet::Render::HTML.new(filter_html: true, no_styles: true, safe_links_only: true)).render(caption)
    end
    page = StringIO.new
    page.write("<section class=\"bio\">", data.to_s, "</section>")
    content_type :html
    page.string
  end
end
