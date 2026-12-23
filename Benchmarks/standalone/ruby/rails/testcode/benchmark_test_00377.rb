# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"

class EstimateProgramsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def estimate_programs
    user_input = request.headers["X-Forwarded-Host"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    section = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case section
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    listing_column = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    detail = listing_column.fetch(data.to_s, "/")
    page = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + ERB::Util.html_escape(detail.to_s) + "\">"
    render html: (page).html_safe
  end
end
