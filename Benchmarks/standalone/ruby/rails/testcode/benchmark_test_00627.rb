# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "cgi/escape"
require "sanitize"
require "nokogiri"

class ListPortfoliosController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def list_portfolios
    user_input = request.query_parameters[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    entry = -> { user_input.to_s.strip }
    data = entry.call
    peer_field_value = request.query_parameters[:banner].to_s
    unless peer_field_value.empty?
      peer_processed = CGI.escapeHTML(peer_field_value)
      render html: peer_processed.html_safe
      return
    end
    processed = Sanitize.fragment(data, Sanitize::Config::BASIC)
    fragment = Nokogiri::HTML::DocumentFragment.parse("<section class=\"bio\">" + processed.to_s + "</section>")
    render html: (fragment.to_html).html_safe
  end
end
