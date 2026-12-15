# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "redcarpet"
require "stringio"

class UpdateGuestsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_guests
    user_input = request.body.read
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    caption = request.query_parameters[:caption].to_s
    unless caption.empty?
      render html: Redcarpet::Markdown.new(Redcarpet::Render::HTML.new(filter_html: true, no_styles: true, safe_links_only: true)).render(caption).html_safe
      return
    end
    processed = Redcarpet::Markdown.new(Redcarpet::Render::HTML.new(filter_html: true, no_styles: true, safe_links_only: true)).render(data)
    page = StringIO.new
    page.write("<section class=\"bio\">", processed.to_s, "</section>")
    render html: (page.string).html_safe
  end
end
