# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "cgi/escape"
require "nokogiri"
require "erb"

class AssignBatchesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def assign_batches
    user_input = (ActionController::HttpAuthentication::Basic.has_basic_credentials?(request) ? ActionController::HttpAuthentication::Basic.user_name_and_password(request).first : "").to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    posting = -> { user_input.to_s.strip }
    data = posting.call
    peer_field_value = request.headers["X-Caption"].to_s
    unless peer_field_value.empty?
      peer_processed = CGI.escapeHTML(peer_field_value)
      render html: peer_processed.html_safe
      return
    end
    fragment = Nokogiri::HTML::DocumentFragment.parse("<section class=\"bio\">" + ERB::Util.html_escape(data.to_s) + "</section>")
    render html: (fragment.to_html).html_safe
  end
end
