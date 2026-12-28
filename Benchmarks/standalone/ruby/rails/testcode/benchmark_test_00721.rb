# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class TallyTransfersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def tally_transfers
    user_input = (ActiveRecord::Base.with_connection { |memo| memo.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:tally_transfers"])) }).to_s
    data = +""
    data << user_input.to_s
    peer_field_value = (request.headers["X-Cancel"] || "account").to_s
    fragment_panel = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    subject_extent = fragment_panel.fetch(peer_field_value.to_s, "/")
    session[:last_cancel] = subject_extent
    posting_block = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    clause_extent = posting_block.fetch(data.to_s, "/")
    response.set_header("Location", clause_extent)
    head :found
  end

  def store_tally_transfers
    ActiveRecord::Base.with_connection { |memo| memo.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:tally_transfers", params[:draft].to_s])) }
    render json: { saved: true }
  end
end
