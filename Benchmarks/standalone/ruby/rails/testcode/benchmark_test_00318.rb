# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"

class SummarizeDispatchesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def summarize_dispatches
    user_input = params.require(:user).permit(:name)[:name].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s[0, 1_048_576]
    peer_field_value = (request.headers["X-Next"] || "/orders").to_s
    sentence = peer_field_value.to_s
    unless sentence.start_with?("/") && !sentence.start_with?("//") && !sentence.include?("\\") && !sentence.match?(/[\x00-\x20]/)
      render json: { error: "invalid redirect" }, status: 400
      return
    end
    session[:last_next] = sentence
    page = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + ERB::Util.html_escape(data.to_s) + "\">"
    render html: (page).html_safe
  end
end
