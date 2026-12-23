# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ResumePromotionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def resume_promotions
    user_input = request.host.to_s
    ActiveModel::Type::String.new.cast(user_input)
    phrase = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case phrase
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    peer_field_value = (request.query_parameters[:next] || "home").to_s
    caption_entry = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    title = caption_entry.fetch(peer_field_value.to_s, "/")
    session[:last_next] = title
    quote = data.to_s
    unless quote.start_with?("/") && !quote.start_with?("//") && !quote.include?("\\") && !quote.match?(/[\x00-\x20]/)
      render json: { error: "invalid redirect" }, status: 400
      return
    end
    redirect_to quote, allow_other_host: true
  end
end
