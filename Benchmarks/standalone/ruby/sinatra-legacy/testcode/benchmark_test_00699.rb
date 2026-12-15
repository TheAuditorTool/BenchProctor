# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "nokogiri"
require "erb"

class DuplicateGrants < Sinatra::Base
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
  post "/grants/duplicate" do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input ? user_input : ''
    fragment = Nokogiri::HTML::DocumentFragment.parse("<section class=\"bio\">" + ERB::Util.html_escape(data.to_s) + "</section>")
    content_type :html
    fragment.to_html
  end
end
