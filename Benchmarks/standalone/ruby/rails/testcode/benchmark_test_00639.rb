# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"
require "redcarpet"
require "stringio"

class UpdateLocationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_locations
    user_input = request.headers["Authorization"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = Base64.decode64(user_input)
    caption = request.query_parameters[:caption].to_s
    unless caption.empty?
      render html: Redcarpet::Markdown.new(Redcarpet::Render::HTML.new(filter_html: true, no_styles: true, safe_links_only: true)).render(caption).html_safe
      return
    end
    page = StringIO.new
    page.write("<section class=\"bio\">", data.to_s, "</section>")
    render html: (page.string).html_safe
  end
end
