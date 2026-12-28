# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"

class NotifyMenusController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def notify_menus
    user_input = params[:id].to_s
    ActiveModel::Type::String.new.cast(user_input)
    note = ->(strip_column) { strip_column.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = note.call(user_input)
    peer_field_value = (request.query_parameters[:next] || "home").to_s
    peer_destinations = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    peer_processed = peer_destinations.fetch(peer_field_value.to_s, "/")
    session[:last_next] = peer_processed
    page = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + ERB::Util.html_escape(data.to_s) + "\">"
    render html: (page).html_safe
  end
end
