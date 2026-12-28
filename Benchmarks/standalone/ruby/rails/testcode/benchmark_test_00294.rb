# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "net/ldap"

class ActivateArticlesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def activate_articles
    user_input = (ActiveRecord::Base.lease_connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:activate_articles"]))).to_s
    text_panel = []
    user_input.to_s.split(',', -1).each { |posting| text_panel << posting.strip }
    data = text_panel.join(',')
    peer_field_value = (request.query_parameters[:unit] || "metric").to_s
    fragment = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9 _.#%\-]+\z/ }
    end.new(value: peer_field_value.to_s)
    unless fragment.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    session[:last_unit] = peer_field_value
    unless data =~ /\A[a-zA-Z0-9 _.#%\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    _ldap_url = URI(ENV.fetch("LDAP_URL", "ldap://directory:1389"))
    bind_dn = ENV.fetch("LDAP_BIND_DN", "")
    bind_password = File.file?("/run/secrets/ldap_bind_password") ? File.read("/run/secrets/ldap_bind_password") : ""
    if bind_dn.empty? || bind_password.empty?
      render json: { error: "directory unavailable" }, status: 503
      return
    end
    ldap = Net::LDAP.new(host: _ldap_url.host, port: _ldap_url.port, auth: { method: :simple, username: bind_dn, password: bind_password })
    updated = ldap.replace_attribute("uid=" + data.to_s + ",ou=people,dc=example,dc=com", :description, "reviewed")
    render json: { updated: updated }
  end

  def store_activate_articles
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:activate_articles", params[:draft].to_s]))
    render json: { saved: true }
  end
end
