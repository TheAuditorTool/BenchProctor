# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "redcarpet"
require "cgi"
require "stringio"

class LockSuppliersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_suppliers
    user_input = (params[:item] || {})[:value].to_s
    ActiveModel::Type::String.new.cast(user_input)
    panel = user_input.split(',')
    data = panel.join(' ')
    peer_field_value = request.query_parameters[:title].to_s
    unless peer_field_value.empty?
      peer_processed = Redcarpet::Markdown.new(Redcarpet::Render::HTML.new(filter_html: true, no_styles: true, safe_links_only: true)).render(peer_field_value)
      render html: peer_processed.html_safe
      return
    end
    processed = CGI.escapeHTML(data)
    page = StringIO.new
    page.write("<section class=\"bio\">", processed.to_s, "</section>")
    render html: (page.string).html_safe
  end
end
