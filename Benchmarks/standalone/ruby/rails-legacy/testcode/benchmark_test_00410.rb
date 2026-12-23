# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "nokogiri"
require "erb"

class CancelLoansController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def cancel_loans
    user_input = request.query_parameters[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    column = -> { user_input.to_s.strip }
    data = column.call
    peer_field_value = (request.headers["X-Region"] || "north").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.#%\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    session[:last_region] = peer_field_value
    fragment = Nokogiri::HTML::DocumentFragment.parse("<section class=\"bio\">" + ERB::Util.html_escape(data.to_s) + "</section>")
    render html: (fragment.to_html).html_safe
  end
end
